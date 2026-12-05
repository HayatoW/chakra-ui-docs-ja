import { Header } from "@/components/docs/header"
import { Box, Center, Heading, Icon, Text, VStack } from "@chakra-ui/react"
import { TbProgressBolt } from "react-icons/tb"

export default function NotFound() {
  return (
    <Box
      css={{
        "--header-height": "104px",
        "--content-height": "calc(100dvh - var(--header-height))",
      }}
    >
      <Header />
      <Center minH="90dvh">
        <VStack gap="4">
          <Icon fontSize="8xl" color="teal.500">
            <TbProgressBolt />
          </Icon>
          <Heading size="2xl">404. ページが見つかりません</Heading>
          <Text>お探しのページは存在しません。</Text>
        </VStack>
      </Center>
    </Box>
  )
}
