import styles from "./Burger.module.scss"

type Props = {
  isOpen: boolean
  onClick: () => void
}

export const Burger = ({ isOpen, onClick }: Props) => {
  return (
    <button
      className={`${styles.burger} ${isOpen ? styles.open : ""}`}
      onClick={onClick}
      aria-label="Toggle menu"
    >
      <span />
      <span />
      <span />
    </button>
  )
}