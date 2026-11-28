export function TopBar({ status }: { status: string }) {
  return <header><div className="brand"><b>⌁</b> Snake</div><div className="status"><i />{status}</div></header>
}
