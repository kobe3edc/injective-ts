// Browser-compatible HDNode-like interface (replaces hdkey dependency)
export interface HDNodeLike {
  publicKey: Buffer
  chainCode: Buffer
}

export enum LedgerDerivationPathType {
  LedgerLive = 'ledger-live',
  LedgerMew = 'ledger-mew',
}

export interface LedgerWalletInfo {
  address: string
  baseDerivationPath: string
  derivationPath: string
  hdKey?: HDNodeLike
  publicKey?: string
}

export enum WalletLedger {
  Ledger = 'ledger',
  LedgerCosmos = 'ledger-cosmos',
  LedgerLegacy = 'ledger-legacy',
}
