import { useRouter } from '@tanstack/react-router'
import { GeneralError } from '@/components/GeneralError'
import { reportError } from '../reportError'

export const RouterError: React.FC = () => {
  const router = useRouter()

  const handleRetry = () => {
    void router.invalidate().catch(reportError)
  }

  return <GeneralError onRetry={handleRetry} />
}
