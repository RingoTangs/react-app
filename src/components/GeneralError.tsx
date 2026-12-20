import { useCanGoBack, useNavigate, useRouter } from '@tanstack/react-router'
import { cn } from 'cn'
import { Button } from '@/components/Button'

type GeneralErrorProps = React.HTMLAttributes<HTMLDivElement> & {
  minimal?: boolean
  onRetry?: () => void
}

export function GeneralError({
  className,
  minimal = false,
  onRetry,
}: GeneralErrorProps) {
  const canGoBack = useCanGoBack()
  const navigate = useNavigate()
  const { history } = useRouter()
  return (
    <div className={cn('h-svh w-full', className)}>
      <div className="m-auto flex h-full w-full flex-col items-center justify-center gap-2">
        {!minimal && (
          <h1 className="text-[7rem] leading-tight font-bold">500</h1>
        )}
        <span className="font-medium">Oops! Something went wrong {`:')`}</span>
        <p className="text-muted-foreground text-center">
          We apologize for the inconvenience. <br /> Please try again later.
        </p>
        {!minimal && (
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            {onRetry && (
              <Button size="lg" onClick={onRetry}>
                Retry
              </Button>
            )}
            {canGoBack && (
              <Button
                size="lg"
                variant="outline"
                onClick={() => history.back()}
              >
                Go Back
              </Button>
            )}
            <Button size="lg" onClick={() => navigate({ to: '/' })}>
              Back to Home
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
