import { Field, FieldError, FieldLabel } from '../../ui/field'
import { Input } from '../../ui/input'

export const ProfilePhoto = () => {
  return (
    <Field>
      <FieldLabel htmlFor="username">Username</FieldLabel>
      
      <FieldError>Choose another username.</FieldError>
    </Field>
  )
}
