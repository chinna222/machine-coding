export default function Avatar({ name }) {
  const avatarName = name?.split(" ").map((nameType) => nameType[0]);
  return <div>{avatarName}</div>;
}
