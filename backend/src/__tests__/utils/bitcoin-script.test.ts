import { parseMultisigScript } from '../../utils/bitcoin-script';

describe('bitcoin script utils', () => {
  describe('parseMultisigScript', () => {
    const pubkeys = [
      '0304e708d258a632ffb128a62ecf5eebd1904e505497d031619513afc8bca7858f',
      '02b9dc03f1133e7cbc7eb311631acc2dbda908fb0f0fae095da2f4dd427f51308a',
      '04678afdb0fe5548271967f1a67130b7105cd6a828e03909a67962e0ea1f61deb649f6bc3f4cef38c4f35504e51ec112de5c384df7ba0b8d578a4c702b6bf11d5f',
    ];

    test('parses multisig scripts that use OP_N aliases', () => {
      const script = [
        'OP_2',
        'OP_PUSHBYTES_33',
        pubkeys[0],
        'OP_PUSHBYTES_33',
        pubkeys[1],
        'OP_PUSHBYTES_65',
        pubkeys[2],
        'OP_3',
        'OP_CHECKMULTISIG',
      ].join(' ');

      expect(parseMultisigScript(script)).toEqual({ m: 2, n: 3 });
    });
  });
});
