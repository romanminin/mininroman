import './Tag.scss'
import clsx from 'clsx'

export default (props) => {
  const { className, children } = props

  return <span className={clsx('tag', className)}>{children}</span>
}
