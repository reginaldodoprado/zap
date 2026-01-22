'use strict';
const _0x20a5d7 = _0x2af0;
(function (_0x1fedea, _0x3f0a35) {
    const _0x3bb78a = _0x2af0, _0x1d4921 = _0x1fedea();
    while (!![]) {
        try {
            const _0x4e0352 = -parseInt(_0x3bb78a(0xdd)) / (0x1f8d + -0xd4f + -0xa1 * 0x1d) + -parseInt(_0x3bb78a(0xee)) / (-0x1046 + -0x1d6b + -0x2db3 * -0x1) + parseInt(_0x3bb78a(0xf6)) / (-0x1f * -0x83 + 0x1 * -0x10da + 0x100) * (-parseInt(_0x3bb78a(0xf4)) / (-0x47 * 0x8 + -0x1eef + 0x212b)) + parseInt(_0x3bb78a(0xeb)) / (-0x1587 + -0x1a * 0x6e + 0x20b8) + -parseInt(_0x3bb78a(0xfb)) / (-0xda0 + 0x643 + 0x1 * 0x763) + -parseInt(_0x3bb78a(0xe8)) / (-0x201d * -0x1 + -0x32f * 0x6 + -0xcfc) + parseInt(_0x3bb78a(0xf9)) / (-0x1da1 + -0x21de + 0x3f87) * (parseInt(_0x3bb78a(0xe2)) / (0x3c6 * -0x8 + 0x59e * -0x2 + 0x2975));
            if (_0x4e0352 === _0x3f0a35)
                break;
            else
                _0x1d4921['push'](_0x1d4921['shift']());
        } catch (_0x296745) {
            _0x1d4921['push'](_0x1d4921['shift']());
        }
    }
}(_0xf70b, 0x13dcf + -0x26681 + 0x332f9));
function _0x2af0(_0x428f37, _0xfb0887) {
    const _0x54b85c = _0xf70b();
    return _0x2af0 = function (_0x28edad, _0x59f888) {
        _0x28edad = _0x28edad - (0x1d6f + 0x46e + -0x1 * 0x2101);
        let _0xadde4c = _0x54b85c[_0x28edad];
        return _0xadde4c;
    }, _0x2af0(_0x428f37, _0xfb0887);
}
const _0x512ca3 = {};
_0x512ca3[_0x20a5d7(0xe4)] = !![], Object[_0x20a5d7(0xdc) + _0x20a5d7(0xfd)](exports, _0x20a5d7(0xec), _0x512ca3);
function _0xf70b() {
    const _0x4665ce = [
        'Tenants',
        'Users',
        'createTabl',
        'DataTypes',
        '6956217pThiwn',
        'INTEGER',
        'value',
        'CASCADE',
        'DATE',
        'churx',
        '757792ZZIIXe',
        'PrapZ',
        'ContactWal',
        '104305aprXRl',
        '__esModule',
        'ivVpN',
        '208536unOCMd',
        'dropTable',
        'JjOOc',
        'exports',
        'allowNull',
        'Contacts',
        '20iTMUcN',
        'XwgHY',
        '26022gKGVgn',
        'ent',
        'sequelize',
        '8fKDFdy',
        'lets',
        '941040GcfArE',
        'type',
        'erty',
        'primaryKey',
        'autoIncrem',
        'JBuyt',
        'defineProp',
        '247337VYiCZW'
    ];
    _0xf70b = function () {
        return _0x4665ce;
    };
    return _0xf70b();
}
const sequelize_1 = require(_0x20a5d7(0xf8));
module[_0x20a5d7(0xf1)] = {
    'up': _0x54078b => {
        const _0x3a3187 = _0x20a5d7, _0x2ba1e1 = {};
        _0x2ba1e1[_0x3a3187(0xe7)] = _0x3a3187(0xea) + _0x3a3187(0xfa), _0x2ba1e1[_0x3a3187(0x100)] = _0x3a3187(0xdf), _0x2ba1e1[_0x3a3187(0xe9)] = _0x3a3187(0xe5), _0x2ba1e1[_0x3a3187(0xf5)] = _0x3a3187(0xf3), _0x2ba1e1[_0x3a3187(0xf0)] = _0x3a3187(0xde);
        const _0xb392e6 = _0x2ba1e1, _0x266e4b = {};
        return _0x266e4b[_0x3a3187(0xfc)] = sequelize_1[_0x3a3187(0xe1)][_0x3a3187(0xe3)], _0x266e4b[_0x3a3187(0xff) + _0x3a3187(0xf7)] = !![], _0x266e4b[_0x3a3187(0xfe)] = !![], _0x266e4b[_0x3a3187(0xf2)] = ![], _0x54078b[_0x3a3187(0xe0) + 'e'](_0xb392e6[_0x3a3187(0xe7)], {
            'id': _0x266e4b,
            'walletId': {
                'type': sequelize_1[_0x3a3187(0xe1)][_0x3a3187(0xe3)],
                'references': {
                    'model': _0xb392e6[_0x3a3187(0x100)],
                    'key': 'id'
                },
                'onUpdate': _0xb392e6[_0x3a3187(0xe9)],
                'onDelete': _0xb392e6[_0x3a3187(0xe9)],
                'allowNull': ![]
            },
            'contactId': {
                'type': sequelize_1[_0x3a3187(0xe1)][_0x3a3187(0xe3)],
                'references': {
                    'model': _0xb392e6[_0x3a3187(0xf5)],
                    'key': 'id'
                },
                'onUpdate': _0xb392e6[_0x3a3187(0xe9)],
                'onDelete': _0xb392e6[_0x3a3187(0xe9)],
                'allowNull': ![]
            },
            'tenantId': {
                'type': sequelize_1[_0x3a3187(0xe1)][_0x3a3187(0xe3)],
                'references': {
                    'model': _0xb392e6[_0x3a3187(0xf0)],
                    'key': 'id'
                },
                'onUpdate': _0xb392e6[_0x3a3187(0xe9)],
                'onDelete': _0xb392e6[_0x3a3187(0xe9)],
                'allowNull': ![]
            },
            'createdAt': {
                'type': sequelize_1[_0x3a3187(0xe1)][_0x3a3187(0xe6)],
                'allowNull': ![]
            },
            'updatedAt': {
                'type': sequelize_1[_0x3a3187(0xe1)][_0x3a3187(0xe6)],
                'allowNull': ![]
            }
        });
    },
    'down': _0x408db6 => {
        const _0x5ca442 = _0x20a5d7, _0x248e84 = {};
        _0x248e84[_0x5ca442(0xed)] = _0x5ca442(0xea) + _0x5ca442(0xfa);
        const _0x44e8c7 = _0x248e84;
        return _0x408db6[_0x5ca442(0xef)](_0x44e8c7[_0x5ca442(0xed)]);
    }
};