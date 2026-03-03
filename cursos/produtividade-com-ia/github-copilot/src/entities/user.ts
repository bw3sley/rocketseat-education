export interface UserProps {
  id: string
  name: string
  email: string
  createdAt: Date
}

export class User {
  readonly id: string
  readonly name: string
  readonly email: string
  readonly createdAt: Date

  private constructor(props: UserProps) {
    this.id = props.id
    this.name = props.name
    this.email = props.email
    this.createdAt = props.createdAt
  }

  static create(props: UserProps): User {
    if (!props.name || props.name.trim().length === 0) {
      throw new Error('Name is required')
    }

    if (!props.email || !props.email.includes('@')) {
      throw new Error('Invalid email')
    }

    return new User(props)
  }

  static restore(props: UserProps): User {
    return new User(props)
  }
}
