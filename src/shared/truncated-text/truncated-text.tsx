type TruncatedTextProps = {
  /** Full string shown in the cell and in the native tooltip. */
  text: string
}

/**
 * One-line catalog text that ends in an ellipsis when it overflows.
 * Desktop caps the width at 200px; phones use the remaining card width.
 * @param props - The full string to show.
 * @returns The truncated text node.
 */
export function TruncatedText({ text }: TruncatedTextProps) {
  return (
    <span className="block max-w-full truncate md:max-w-[200px]" title={text}>
      {text}
    </span>
  )
}
