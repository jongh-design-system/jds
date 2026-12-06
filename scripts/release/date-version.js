export function nextDateVersion({ oldVersion, type }, date) {
  const [major, previousDate, sequence] = oldVersion.split(".").map(Number)
  if (type === "major") return `${major + 1}.${date}.1`
  if (Number(date) < previousDate) {
    throw new Error(`Release date ${date} precedes ${oldVersion}`)
  }
  const nextSequence = previousDate === Number(date) ? sequence + 1 : 1
  return `${major}.${date}.${nextSequence}`
}
