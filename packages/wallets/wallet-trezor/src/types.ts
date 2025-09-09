// Browser-compatible HDNode-like interface (replaces hdkey dependency)
export interface HDNodeLike {
  publicKey: Buffer
  chainCode: Buffer
}

export enum TrezorDerivationPathType {
  Bip32 = 'bip32',
  Bip44 = 'bip44',
  Legacy = 'legacy',
}

export interface TrezorWalletInfo {
  address: string
  hdKey: HDNodeLike
  derivationPath: string
}
