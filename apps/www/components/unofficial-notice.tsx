import { docsConfig } from "@/docs.config"
import { Link, Text, type TextProps } from "@chakra-ui/react"

interface Props extends TextProps {
  slug: string
}

export const UnofficialNotice = (props: Props) => {
  const { slug, ...rest } = props
  return (
    <Text
      textStyle="sm"
      color="fg.muted"
      borderWidth="1px"
      rounded="l2"
      px="3"
      py="2"
      {...rest}
    >
      このページは Chakra UI 公式ドキュメントの非公式な日本語訳です。
      最新かつ正確な情報は
      <Link variant="underline" href={`${docsConfig.originalUrl}/${slug}`}>
        英語の原文
      </Link>
      を参照してください。
    </Text>
  )
}
