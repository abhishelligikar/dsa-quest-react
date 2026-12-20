import { Link } from 'react-router-dom'
import Mascot from '../components/Mascot'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg py-20 text-center">
      <Mascot className="mx-auto w-40 animate-float" />
      <p className="mt-4 font-display text-6xl font-semibold text-grape-700">404</p>
      <h1 className="mt-2 text-3xl">This quest does not exist</h1>
      <p className="mt-2 font-semibold text-ink-soft">
        The page wandered off into a null pointer. Let&rsquo;s head back to the map.
      </p>
      <Link to="/" className="btn btn-primary mt-6">
        ← Back to the quest map
      </Link>
    </div>
  )
}
