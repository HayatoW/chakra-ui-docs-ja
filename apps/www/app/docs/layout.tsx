import { Header } from "@/components/docs/header"
import { Container, SkipNavContent, SkipNavLink } from "@chakra-ui/react"
import { MobileSidebarNav, SidebarStart } from "./sidebar"

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SkipNavLink>コンテンツへスキップ</SkipNavLink>
      <Header />
      <main>
        <MobileSidebarNav />
        <Container display="flex">
          <SidebarStart />
          <SkipNavContent />
          {children}
        </Container>
      </main>
    </>
  )
}
