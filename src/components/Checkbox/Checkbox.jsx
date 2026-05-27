import './Checkbox.scss'
import clsx from 'clsx'
import getIdFromTitle from '@/utils/getIdFromTitle'

export default (props) => {
  const {
    className,
    id = getIdFromTitle(props.name || 'checkbox'),
    name,
    isRequired,
    children,
  } = props

  return (
    <div className={clsx('checkbox-field', className)}>
      <input
        className="checkbox-field__control"
        type="checkbox"
        id={id}
        name={name}
        required={isRequired}
        value="1"
      />
      <label className="checkbox-field__label" htmlFor={id}>
        {children}
      </label>
    </div>
  )
}
