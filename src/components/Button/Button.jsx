import './Button.scss'
import clsx from 'clsx'

export default (props) => {
  const { className, type = 'button', href, target, rel, children, ...rest } = props

  const isLink = href !== undefined
  const Component = isLink ? 'a' : 'button'
  const linkAttributes = { href, target, rel }
  const buttonAttributes = { type }
  const attributesByTag = isLink ? linkAttributes : buttonAttributes

  return (
    <Component className={clsx('button', className)} {...attributesByTag} {...rest}>
      {children}
    </Component>
  )
}
