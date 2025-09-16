import { ILineStatus } from "../Interfaces";

export function sortLineStatus(lines: ILineStatus[]): ILineStatus[] {
  return lines.slice().sort((a, b) => {
    const aStatus = a.lineStatuses[0]?.statusSeverityDescription;
    const bStatus = b.lineStatuses[0]?.statusSeverityDescription;
    if (aStatus === "Good Service" && bStatus !== "Good Service") return 1;
    if (aStatus !== "Good Service" && bStatus === "Good Service") return -1;
    return 0;
  });
}

export function splitIntoColumns<T>(items: T[]): [T[], T[]] {
  const column1: T[] = [];
  const column2: T[] = [];

  items.forEach((item, index) => {
    if (index % 2 === 0) {
      column1.push(item);
    } else {
      column2.push(item);
    }
  });

  return [column1, column2];
}
