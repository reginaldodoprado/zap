const usuario = JSON.parse(localStorage.getItem('usuario'))

// State mínimo necessário - apenas para rastrear tokens adicionados
// O controle real é feito pelo script CDN (window.wavoip)
const defaultState = {
  wavoip: {}, // Apenas para rastrear quais tokens foram adicionados: { [token]: { inbox_name, token } }
};

export const actions = {
  startWavoip: async ({ commit, state, dispatch }, { inboxName, token }) => {

    if (state.wavoip && state.wavoip[token] && token) {
      return;
    }

    if(usuario.blockWavoip) {
      window.wavoipWebphone.destroy();
      return;
    }

    if(usuario.profile === 'superadmin') {
      return;
    }

    const tokens = token.includes(',') ? token.split(',').map(t => t.trim()) : [token];

    if(tokens.length >= 1) {
      const wavoipapi = await window.wavoipWebphone.render()
      if(!wavoipapi) {
        return;
      }
    }
   
    for (const token of tokens){
      if (state.wavoip && state.wavoip[token]) {
        continue;
      }
      window.wavoip.device.addDevice(token);
      // Registra o token no state para rastreamento
      commit('ADD_WAVOIP', {
        token: token,
        inboxName: inboxName,
      });
    }
  },
  outcomingCall: async ({ commit, state, dispatch }, callInfo) => {
    let { phone } = callInfo;
    // Verifica se window.wavoip está disponível
    if (!window.wavoip) {
      console.error('Wavoip não está disponível. Certifique-se de que o script foi carregado.');
      throw new Error('Wavoip não está disponível');
    }

    // Usa APENAS o token especificado - não tenta outros tokens
    let fromTokens = [];
    
    // Prioridade: instances > token > erro
    if (callInfo.instances && Array.isArray(callInfo.instances) && callInfo.instances.length > 0) {
      // Se instances foi passado, usa apenas esses tokens
      fromTokens = callInfo.instances.flatMap(t => t.split(',').map(x => x.trim()));
    } else if (callInfo.token) {
      // Se token foi passado, usa apenas esse token
      fromTokens = callInfo.token.includes(',')
        ? callInfo.token.split(',').map(t => t.trim())
        : [callInfo.token];
    } else {
      // Se nenhum token foi especificado, lança erro
      throw new Error('Token não especificado. É necessário informar um token para realizar a chamada.');
    }

    // Valida se os tokens existem no state
    fromTokens = fromTokens.filter(token => {
      if (!state.wavoip || !state.wavoip[token]) {
        console.warn(`Token ${token} não foi adicionado ao Wavoip.`);
        return false;
      }
      return true;
    });

    if (fromTokens.length === 0) {
      throw new Error('Nenhum token válido disponível para realizar a chamada. Certifique-se de que o token foi adicionado.');
    }

    try {
      // Realiza a chamada usando APENAS o(s) token(s) especificado(s)
      // https://wavoip.gitbook.io/api/wavoip-api-websocket#realizando-uma-ligacao-outgoing
      const result = await window.wavoip.call.startCall({
        to: phone,
        fromTokens: fromTokens // Usa apenas os tokens especificados
      });

      if (result.err) {
        // Se houver erro, lança exceção imediatamente - não tenta outros tokens
        const errorMessage = result.err.message || 'Erro ao realizar chamada';
        console.error('Erro ao realizar chamada:', errorMessage);
        console.error('Token(s) usado(s):', fromTokens);
        throw new Error(errorMessage || 'Linha ocupada, tente mais tarde ou faça um upgrade');
      }

      // Chamada iniciada com sucesso
      const callOutgoing = result.call;
      
      if (!callOutgoing) {
        throw new Error('Chamada não foi criada');
      }

      // Obtém informações do dispositivo usado
      const deviceToken = callOutgoing.device_token;
      const inbox_name = state.wavoip[deviceToken]?.inbox_name || '';

      // Configura callbacks para eventos da chamada conforme documentação
      // O controle visual é feito pelo CDN, apenas logamos eventos se necessário
      callOutgoing.onPeerAccept((callActive) => {
        // Chamada foi aceita pelo outro lado
        console.log('Chamada aceita:', callActive);

        // Configura callbacks para chamada ativa
        callActive.onEnd(() => {
          console.log('Chamada finalizada');
        });

        callActive.onError((err) => {
          console.error('Erro durante a chamada:', err);
        });

        callActive.onPeerMute(() => {
          console.log('Outro participante se mutou');
        });

        callActive.onPeerUnmute(() => {
          console.log('Outro participante se desmutou');
        });
      });

      callOutgoing.onPeerReject(() => {
        console.log('Chamada rejeitada');
      });

      callOutgoing.onUnanswered(() => {
        console.log('Chamada não atendida');
      });

      callOutgoing.onEnd(() => {
        console.log('Chamada finalizada');
      });

      callOutgoing.onStatus((status) => {
        console.log('Status da chamada:', status);
      });

    } catch (error) {
      console.error('Erro ao realizar chamada:', error.message);
      throw error;
    }
  },
};

export const mutations = {
  // Apenas para rastrear quais tokens foram adicionados
  ADD_WAVOIP($state, data) {
    $state.wavoip = {
      ...$state.wavoip,
      [data.token]: { 
        inbox_name: data.inboxName, 
        token: data.token
      },
    };
  },
};

export default {
  namespaced: true,
  state: defaultState,
  actions,
  mutations,
};