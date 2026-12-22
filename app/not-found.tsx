import Link from "next/link"
import { PageHead, textLink } from "@/components/ui"

const NotFound = () => (
  <PageHead title="ここには、ページがありません。">
    <p>
      移動したか、URLが違う可能性があります。
      <Link href="/spots/" className={textLink}>
        跡地一覧
      </Link>
      から探してください。
    </p>
  </PageHead>
)

export default NotFound
