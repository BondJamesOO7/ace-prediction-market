import { useEffect, useRef } from 'react'
import { toast } from 'sonner'
import { toHex } from 'viem'
import { useAccount, useSwitchChain, useWaitForTransactionReceipt, useWriteContract } from 'wagmi'
import { ARC_CHAIN, ARC_CHAIN_ID, parseTxError } from '@/lib/market'

type WriteArgs = Parameters<ReturnType<typeof useWriteContract>['writeContractAsync']>

// Base Builder Code (ERC-8021 attribution suffix) for bc_o4z9nuor
const BUILDER_CODE = 'bc_o4z9nuor'
const BUILDER_CODE_HEX = toHex(BUILDER_CODE).slice(2)
const BUILDER_CODE_LEN = (BUILDER_CODE.length).toString(16).padStart(2, '0')
const ERC8021_SUFFIX = `0x${BUILDER_CODE_HEX}${BUILDER_CODE_LEN}0080218021802180218021802180218021` as `0x${string}`

/**
 * One contract write with real wallet + receipt states.
 * Switches the wallet to the active Base network first when it is on another chain.
 */
export function useTx(onConfirmed?: () => void) {
  const { chainId } = useAccount()
  const { switchChainAsync } = useSwitchChain()
  const { writeContractAsync, data: hash, isPending, reset } = useWriteContract()
  const receipt = useWaitForTransactionReceipt({ hash, chainId: ARC_CHAIN_ID })
  const callback = useRef(onConfirmed)
  useEffect(() => {
    callback.current = onConfirmed
  })

  useEffect(() => {
    if (receipt.isSuccess) callback.current?.()
  }, [receipt.isSuccess])

  useEffect(() => {
    if (receipt.isError) toast.error('The transaction could not be confirmed. Please try again.')
  }, [receipt.isError])

  const send = async (args: WriteArgs) => {
    try {
      if (chainId !== ARC_CHAIN_ID) {
        try {
          await switchChainAsync({ chainId: ARC_CHAIN_ID })
        } catch {
          const ethereum = (window as { ethereum?: { request: (p: unknown) => Promise<unknown> } }).ethereum
          if (ethereum) {
            await ethereum.request({
              method: 'wallet_addEthereumChain',
              params: [
                {
                  chainId: `0x${ARC_CHAIN_ID.toString(16)}`,
                  chainName: ARC_CHAIN.name,
                  nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
                  rpcUrls: ['https://publicnode.com', 'https://base.org'],
                  blockExplorerUrls: [ARC_CHAIN.explorerBase],
                },
              ],
            })
          }
        }
      }
      await writeContractAsync({
        ...args,
        chainId: ARC_CHAIN_ID,
        dataSuffix: ERC8021_SUFFIX,
      } as WriteArgs)
    } catch (error) {
      console.error('[useTx] send failed:', error)
      const text = parseTxError(error)
      if (text) toast.error(text)
    }
  }

  return {
    send,
    reset,
    hash,
    isPending,
    isConfirming: !!hash && receipt.isLoading,
    isSuccess: receipt.isSuccess,
  }
}
