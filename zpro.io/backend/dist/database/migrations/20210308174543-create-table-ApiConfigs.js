'use strict';
function _0x28b1() {
    const _0x5b97fd = [
        'literal',
        'defineProp',
        'gen_random',
        '431670XJnoTO',
        'UUID',
        'TEXT',
        'value',
        'DataTypes',
        'DATE',
        '82hWKwgY',
        'CASCADE',
        'svoPY',
        '__esModule',
        'Users',
        'SET\x20NULL',
        'INTEGER',
        'Sequelize',
        'ApiConfigs',
        'zjCIK',
        'GSVRj',
        'Whatsapps',
        'erty',
        '_uuid()',
        'sequelize',
        '157847bonqWx',
        'KeDLC',
        '5237361Sehiuv',
        'Tenants',
        'STRING',
        '11005608meaepf',
        'all',
        '10634799sLZYdJ',
        '5zXCdjr',
        'isUrl',
        'exports',
        'fklvQ',
        '95031TQVTMi',
        'createTabl',
        'dropTable',
        '4441608DPhkcU',
        'IQXQy',
        'BOOLEAN',
        'FRrib',
        'iYBor'
    ];
    _0x28b1 = function () {
        return _0x5b97fd;
    };
    return _0x28b1();
}
const _0x135d74 = _0x2f0d;
(function (_0x37a1c2, _0x25ff45) {
    const _0x27afb5 = _0x2f0d, _0x1ac3af = _0x37a1c2();
    while (!![]) {
        try {
            const _0x2f75c8 = parseInt(_0x27afb5(0x1e9)) / (-0x1b48 + 0x2 * -0x607 + -0x9 * -0x45f) + parseInt(_0x27afb5(0x1da)) / (-0x18a7 * -0x1 + -0x1dd8 + -0xb * -0x79) * (parseInt(_0x27afb5(0x1f5)) / (-0xe3 * 0x1f + -0x7e + 0x1bfe)) + -parseInt(_0x27afb5(0x1f8)) / (-0x6 * -0x5e + 0x429 * -0x8 + 0x1f18) + parseInt(_0x27afb5(0x1f1)) / (-0x1 * -0xd81 + 0x8d5 + -0x1651) * (parseInt(_0x27afb5(0x200)) / (0x1fa8 + 0x1c6b + -0x3c0d * 0x1)) + -parseInt(_0x27afb5(0x1f0)) / (-0x2131 * 0x1 + 0x1a66 * 0x1 + 0x3 * 0x246) + parseInt(_0x27afb5(0x1ee)) / (-0xdf * 0x26 + 0x2563 + -0xb * 0x63) + parseInt(_0x27afb5(0x1eb)) / (0x71f * -0x3 + -0x25 + 0x158b);
            if (_0x2f75c8 === _0x25ff45)
                break;
            else
                _0x1ac3af['push'](_0x1ac3af['shift']());
        } catch (_0x1dc799) {
            _0x1ac3af['push'](_0x1ac3af['shift']());
        }
    }
}(_0x28b1, -0x560b1 * 0x2 + -0x2 * 0xb096f + -0x2de608 * -0x1));
function _0x2f0d(_0x31cf19, _0x1abd18) {
    const _0x2d5a34 = _0x28b1();
    return _0x2f0d = function (_0x434ee5, _0x497c76) {
        _0x434ee5 = _0x434ee5 - (-0x598 + -0x799 + 0x2 * 0x783);
        let _0x50d7d8 = _0x2d5a34[_0x434ee5];
        return _0x50d7d8;
    }, _0x2f0d(_0x31cf19, _0x1abd18);
}
const _0x1b1815 = {};
_0x1b1815[_0x135d74(0x1d7)] = !![], Object[_0x135d74(0x1fe) + _0x135d74(0x1e6)](exports, _0x135d74(0x1dd), _0x1b1815);
const sequelize_1 = require(_0x135d74(0x1e8));
module[_0x135d74(0x1f3)] = {
    'up': _0x2971f7 => {
        const _0x455773 = _0x135d74, _0x2c81fd = {};
        _0x2c81fd[_0x455773(0x1fb)] = _0x455773(0x1e2), _0x2c81fd[_0x455773(0x1ea)] = _0x455773(0x1ff) + _0x455773(0x1e7), _0x2c81fd[_0x455773(0x1e3)] = _0x455773(0x1e5), _0x2c81fd[_0x455773(0x1e4)] = _0x455773(0x1db), _0x2c81fd[_0x455773(0x1fc)] = _0x455773(0x1df), _0x2c81fd[_0x455773(0x1f4)] = _0x455773(0x1de), _0x2c81fd[_0x455773(0x1dc)] = _0x455773(0x1ec);
        const _0x564ce2 = _0x2c81fd, _0x3e7543 = {};
        _0x3e7543[_0x455773(0x1f2)] = !![];
        const _0x2ed2d5 = {};
        return _0x2ed2d5[_0x455773(0x1f2)] = !![], Promise[_0x455773(0x1ef)]([_0x2971f7[_0x455773(0x1f6) + 'e'](_0x564ce2[_0x455773(0x1fb)], {
                'id': {
                    'allowNull': ![],
                    'primaryKey': !![],
                    'type': sequelize_1[_0x455773(0x1d8)][_0x455773(0x1d5)],
                    'defaultValue': sequelize_1[_0x455773(0x1e1)][_0x455773(0x1fd)](_0x564ce2[_0x455773(0x1ea)])
                },
                'sessionId': {
                    'type': sequelize_1[_0x455773(0x1d8)][_0x455773(0x1e0)],
                    'references': {
                        'model': _0x564ce2[_0x455773(0x1e3)],
                        'key': 'id'
                    },
                    'onUpdate': _0x564ce2[_0x455773(0x1e4)],
                    'onDelete': _0x564ce2[_0x455773(0x1fc)]
                },
                'name': {
                    'type': sequelize_1[_0x455773(0x1d8)][_0x455773(0x1ed)],
                    'allowNull': ![],
                    'defaultValue': ''
                },
                'isActive': {
                    'type': sequelize_1[_0x455773(0x1d8)][_0x455773(0x1fa)],
                    'allowNull': ![],
                    'defaultValue': !![]
                },
                'token': {
                    'type': sequelize_1[_0x455773(0x1d8)][_0x455773(0x1ed)],
                    'allowNull': !![],
                    'defaultValue': null
                },
                'userId': {
                    'type': sequelize_1[_0x455773(0x1d8)][_0x455773(0x1e0)],
                    'references': {
                        'model': _0x564ce2[_0x455773(0x1f4)],
                        'key': 'id'
                    },
                    'onUpdate': _0x564ce2[_0x455773(0x1e4)],
                    'onDelete': _0x564ce2[_0x455773(0x1fc)]
                },
                'tenantId': {
                    'type': sequelize_1[_0x455773(0x1d8)][_0x455773(0x1e0)],
                    'references': {
                        'model': _0x564ce2[_0x455773(0x1dc)],
                        'key': 'id'
                    },
                    'onUpdate': _0x564ce2[_0x455773(0x1e4)],
                    'onDelete': _0x564ce2[_0x455773(0x1e4)],
                    'allowNull': ![],
                    'defaultValue': 0x1
                },
                'urlServiceStatus': {
                    'type': sequelize_1[_0x455773(0x1d8)][_0x455773(0x1d6)],
                    'allowNull': !![],
                    'defaultValue': null,
                    'validate': _0x3e7543
                },
                'urlMessageStatus': {
                    'type': sequelize_1[_0x455773(0x1d8)][_0x455773(0x1d6)],
                    'allowNull': !![],
                    'defaultValue': null,
                    'validate': _0x2ed2d5
                },
                'createdAt': {
                    'type': sequelize_1[_0x455773(0x1d8)][_0x455773(0x1d9)],
                    'allowNull': ![]
                },
                'updatedAt': {
                    'type': sequelize_1[_0x455773(0x1d8)][_0x455773(0x1d9)],
                    'allowNull': ![]
                }
            })]);
    },
    'down': _0x50a259 => {
        const _0x384ab3 = _0x135d74, _0x3c178f = {};
        _0x3c178f[_0x384ab3(0x1f9)] = _0x384ab3(0x1e2);
        const _0x2f557d = _0x3c178f;
        return Promise[_0x384ab3(0x1ef)]([_0x50a259[_0x384ab3(0x1f7)](_0x2f557d[_0x384ab3(0x1f9)])]);
    }
};