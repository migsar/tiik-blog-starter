export function sortByDate(a: any, b: any) {
  const aDate = new Date(a.data.created);
  const bDate = new Date(b.data.created);
  return bDate.valueOf() - aDate.valueOf();
}

export default sortByDate;
