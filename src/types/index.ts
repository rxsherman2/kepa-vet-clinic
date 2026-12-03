export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'light'
export type TitleLevel = 1 | 2 | 3 | 4 | 5 | 6
export type TextVariant = 'body' | 'lead' | 'muted' | 'small'
export type MenuVariant = 'header' | 'footer'

export type IconName =
  | 'paw' | 'stethoscope' | 'shield' | 'scissors' | 'tooth' | 'activity' | 'heart'
  | 'phone' | 'mail' | 'map-pin' | 'clock' | 'chevron-down' | 'external'
  | 'home' | 'leaf' | 'droplet' | 'globe' | 'menu' | 'close'

export interface MenuItemData {
  label: string
  href: string
}
