import styles from "./styles.module.css";
export default function Avatar({ name }) {
  const getRandomLightColor = () => {
    const hue = Math.floor(Math.random() * 360);
    const saturation = Math.floor(Math.random() * 30) + 60; // 60%–90%
    const lightness = Math.floor(Math.random() * 10) + 82; // 82%–92%

    return `hsl(${hue}, ${saturation}%, ${lightness}%)`;
  };
  const avatarName = name?.split(" ").map((nameType) => nameType[0]);
  return (
    <div
      className={styles.avatar}
      style={{ backgroundColor: getRandomLightColor() }}
    >
      {avatarName}
    </div>
  );
}
