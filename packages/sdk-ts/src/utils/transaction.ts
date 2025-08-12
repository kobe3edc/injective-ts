import * as secp256k1 from 'secp256k1'
import {
  TypedDataUtils,
  SignTypedDataVersion,
  type TypedMessage,
  type MessageTypes,
} from '@metamask/eth-sig-util'
import { recoverPublicKey } from 'viem'

export const recoverTypedSignaturePubKey = async (
  data: TypedMessage<MessageTypes>,
  signature: string,
): Promise<string> => {
  const compressedPubKeyPrefix = Buffer.from('04', 'hex')
  const message = TypedDataUtils.eip712Hash(data, SignTypedDataVersion.V4)
  const publicKeyHex = await recoverPublicKey({
    hash: `0x${message.toString('hex')}` as `0x${string}`,
    signature: signature as `0x${string}`,
  })
  const prefixedKey = Buffer.concat([
    compressedPubKeyPrefix,
    Buffer.from(publicKeyHex.slice(2), 'hex'),
  ])
  const compressedKey = Buffer.from(secp256k1.publicKeyConvert(prefixedKey))

  return `0x${compressedKey.toString('hex')}`
}
