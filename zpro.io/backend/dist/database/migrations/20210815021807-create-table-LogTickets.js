'use strict';
const _0x328b5c = _0x2e1b;
(function (_0x2e54f6, _0x55a473) {
    const _0x4f1f23 = _0x2e1b, _0x35e7ca = _0x2e54f6();
    while (!![]) {
        try {
            const _0x50f183 = parseInt(_0x4f1f23(0x213)) / (-0x563 * -0x5 + -0x2 * 0x7a2 + -0xbaa) * (parseInt(_0x4f1f23(0x206)) / (0x251 * -0x3 + -0x3 * 0x566 + 0x1727)) + -parseInt(_0x4f1f23(0x1ff)) / (-0x1 * -0x2702 + -0x1 * 0x1edb + -0x824) + parseInt(_0x4f1f23(0x1f9)) / (-0x115 * 0x1d + 0x196c + 0x5f9) + parseInt(_0x4f1f23(0x1f6)) / (0x1 * 0x895 + 0x2283 + -0x2b13) * (parseInt(_0x4f1f23(0x20a)) / (-0x25f + 0x1c09 + -0x19a4)) + parseInt(_0x4f1f23(0x210)) / (0x2 * -0xd0e + -0x1b09 + 0x352c) + parseInt(_0x4f1f23(0x214)) / (-0x160a + -0x969 + 0x1f7b) + -parseInt(_0x4f1f23(0x211)) / (0x297 + -0x9 * 0x102 + -0x1 * -0x684);
            if (_0x50f183 === _0x55a473)
                break;
            else
                _0x35e7ca['push'](_0x35e7ca['shift']());
        } catch (_0x289115) {
            _0x35e7ca['push'](_0x35e7ca['shift']());
        }
    }
}(_0x57e0, -0x115028 + -0x9550e * -0x1 + 0x54 * 0x352c));
function _0x2e1b(_0x96abae, _0x4488ac) {
    const _0x1309ef = _0x57e0();
    return _0x2e1b = function (_0x40305b, _0x5d4a6e) {
        _0x40305b = _0x40305b - (0x1c9e + 0x202d + -0x3ad7);
        let _0x578582 = _0x1309ef[_0x40305b];
        return _0x578582;
    }, _0x2e1b(_0x96abae, _0x4488ac);
}
const _0x1dc27e = {};
function _0x57e0() {
    const _0x5b0351 = [
        'defineProp',
        '14519hEPdQy',
        '1699448sZwElC',
        'PhgkR',
        'Users',
        'value',
        'iQtSn',
        'sequelize',
        'primaryKey',
        '4533520pSLpyK',
        'DATE',
        'STRING',
        '3265708ANeTcb',
        'dropTable',
        'qlMDI',
        'sbRon',
        'Queues',
        'allowNull',
        '654732Obgkzs',
        'DataTypes',
        'autoIncrem',
        'sxGxg',
        'exports',
        'gVVzf',
        'CASCADE',
        '166TrPrKY',
        'ent',
        'createTabl',
        'type',
        '6tcOlSj',
        '__esModule',
        'INTEGER',
        'erty',
        'Tickets',
        'LogTickets',
        '737590kMTdFT',
        '21666519JymIFm'
    ];
    _0x57e0 = function () {
        return _0x5b0351;
    };
    return _0x57e0();
}
_0x1dc27e[_0x328b5c(0x217)] = !![], Object[_0x328b5c(0x212) + _0x328b5c(0x20d)](exports, _0x328b5c(0x20b), _0x1dc27e);
const sequelize_1 = require(_0x328b5c(0x1f4));
module[_0x328b5c(0x203)] = {
    'up': _0x3d6df8 => {
        const _0x19bc57 = _0x328b5c, _0x212fb8 = {};
        _0x212fb8[_0x19bc57(0x218)] = _0x19bc57(0x20f), _0x212fb8[_0x19bc57(0x204)] = _0x19bc57(0x216), _0x212fb8[_0x19bc57(0x202)] = _0x19bc57(0x205), _0x212fb8[_0x19bc57(0x1fc)] = _0x19bc57(0x20e), _0x212fb8[_0x19bc57(0x1fb)] = _0x19bc57(0x1fd);
        const _0xf599db = _0x212fb8, _0x1e177b = {};
        return _0x1e177b[_0x19bc57(0x209)] = sequelize_1[_0x19bc57(0x200)][_0x19bc57(0x20c)], _0x1e177b[_0x19bc57(0x201) + _0x19bc57(0x207)] = !![], _0x1e177b[_0x19bc57(0x1f5)] = !![], _0x1e177b[_0x19bc57(0x1fe)] = ![], _0x3d6df8[_0x19bc57(0x208) + 'e'](_0xf599db[_0x19bc57(0x218)], {
            'id': _0x1e177b,
            'userId': {
                'type': sequelize_1[_0x19bc57(0x200)][_0x19bc57(0x20c)],
                'references': {
                    'model': _0xf599db[_0x19bc57(0x204)],
                    'key': 'id'
                },
                'onUpdate': _0xf599db[_0x19bc57(0x202)],
                'onDelete': _0xf599db[_0x19bc57(0x202)],
                'allowNull': !![],
                'defaultValue': null
            },
            'ticketId': {
                'type': sequelize_1[_0x19bc57(0x200)][_0x19bc57(0x20c)],
                'references': {
                    'model': _0xf599db[_0x19bc57(0x1fc)],
                    'key': 'id'
                },
                'onUpdate': _0xf599db[_0x19bc57(0x202)],
                'onDelete': _0xf599db[_0x19bc57(0x202)],
                'allowNull': ![]
            },
            'queueId': {
                'type': sequelize_1[_0x19bc57(0x200)][_0x19bc57(0x20c)],
                'references': {
                    'model': _0xf599db[_0x19bc57(0x1fb)],
                    'key': 'id'
                },
                'onUpdate': _0xf599db[_0x19bc57(0x202)],
                'onDelete': _0xf599db[_0x19bc57(0x202)],
                'defaultValue': null,
                'allowNull': !![]
            },
            'type': {
                'type': sequelize_1[_0x19bc57(0x200)][_0x19bc57(0x1f8)],
                'allowNull': ![]
            },
            'createdAt': {
                'type': sequelize_1[_0x19bc57(0x200)][_0x19bc57(0x1f7)],
                'allowNull': ![]
            },
            'updatedAt': {
                'type': sequelize_1[_0x19bc57(0x200)][_0x19bc57(0x1f7)],
                'allowNull': ![]
            }
        });
    },
    'down': _0x42ae29 => {
        const _0x153e90 = _0x328b5c, _0x1258af = {};
        _0x1258af[_0x153e90(0x215)] = _0x153e90(0x20f);
        const _0x1a163a = _0x1258af;
        return _0x42ae29[_0x153e90(0x1fa)](_0x1a163a[_0x153e90(0x215)]);
    }
};