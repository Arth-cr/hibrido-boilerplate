import React, { useState } from 'react'
import { Collapsible } from 'vtex.styleguide'
import { marked } from 'marked'
import { useCssHandles } from 'vtex.css-handles'

import { HANDLES_CollapsibleInfos } from '.'

interface CollapsibleItemProps {
  title: string
  text: string
}
export const CollapsibleItem = ({ title, text }: CollapsibleItemProps) => {
  const { handles } = useCssHandles(HANDLES_CollapsibleInfos)
  const [open, setOpen] = useState(false)
  const textContent = marked.parse(text)

  const Close = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="13"
      height="3"
      viewBox="0 0 13 3"
    >
      <g>
        <g>
          <path
            fill="#f0f4f7"
            d="M9.15 2.337c-2.752 0-5.503.002-8.254-.003-.175 0-.365-.003-.522-.086-.263-.14-.399-.437-.37-.806C.03 1.079.19.819.47.716.594.67.729.666.859.666c5.54-.003 5.727-.003 11.267 0 .148 0 .303.012.441.07.288.122.468.518.426.872-.046.392-.265.667-.577.711-.12.018-.243.018-.365.018H9.15"
          />
        </g>
      </g>
    </svg>
  )

  const Open = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="13"
      height="13"
      viewBox="0 0 13 13"
    >
      <g>
        <g>
          <path
            fill="#f0f4f7"
            d="M6.44 12.996c-.363-.027-.623-.187-.725-.467a1.139 1.139 0 0 1-.051-.388l-.002-4.804c-1.589 0-3.177 0-4.766-.003-.175 0-.365-.003-.522-.086-.263-.14-.399-.436-.37-.807.026-.362.187-.623.467-.725a1.12 1.12 0 0 1 .388-.05l4.804-.003c0-1.194 0-2.558.002-4.79 0-.147.012-.302.07-.441.122-.287.517-.468.871-.426.392.046.667.265.712.578.017.12.017.243.017.364l.001 2.901v1.814l4.79.003c.148 0 .303.012.441.07.288.122.468.517.426.872-.045.391-.265.667-.578.711-.12.017-.242.017-.364.017l-2.901.001H7.336c0 1.589 0 3.178-.003 4.767 0 .175-.003.365-.087.521-.128.241-.386.375-.712.375-.03 0-.062-.001-.094-.004z"
          />
        </g>
      </g>
    </svg>
  )

  const settingsCollapsible = {
    header: (
      <h2 className={handles.CollapsibleInfos_title}>
        {title} {!open ? Open : Close}
      </h2>
    ),
    onClick: () => setOpen(!open),
    isOpen: open,
    caretColor: 'muted',
    align: 'right',
  }
  return (
    <Collapsible {...settingsCollapsible}>
      <div
        className={handles.CollapsibleInfos_text}
        dangerouslySetInnerHTML={{
          __html: textContent,
        }}
      />
    </Collapsible>
  )
}
