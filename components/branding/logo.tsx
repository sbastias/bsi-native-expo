import BsiLogo from "@/assets/images/logos/bsi-logo-stacked.svg"

export function StackedLogo(props: {
  width?: number
  height?: number
  fill?: string
}) {
  console.log("Props being passed:", props)

  return (
    <BsiLogo
      width={props.width || 120}
      height={props.width ? (props.width * 91.7) / 314.03 : props.height || 36}
      color={props.fill || "#3e1e22"}
    />
  )
}
