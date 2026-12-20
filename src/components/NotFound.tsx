import { useCanGoBack, useNavigate, useRouter } from '@tanstack/react-router'
import { Button } from '@/components/Button'

export const NotFound: React.FC = () => {
  const canGoBack = useCanGoBack()
  const navigate = useNavigate()
  const { history } = useRouter()
  return (
    <main className="flex min-h-svh">
      <div className="m-auto flex w-full flex-col items-center justify-center gap-2">
        <h1 className="text-[7rem] leading-tight font-bold">404</h1>
        <span className="font-medium">Oops! Page Not Found!</span>
        <p className="text-muted-foreground text-center">
          It seems like the page you're looking for <br />
          does not exist or might have been removed.
        </p>
        <div className="mt-6 flex gap-4">
          {canGoBack && (
            <Button size="lg" variant="outline" onClick={() => history.back()}>
              Go Back
            </Button>
          )}
          <Button size="lg" onClick={() => navigate({ to: '/' })}>
            Back to Home
          </Button>
        </div>
      </div>
    </main>
  )
}
