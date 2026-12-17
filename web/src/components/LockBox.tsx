import { Icon } from "./Icon";
export function LockBox({ lock }: { lock: { en: string; uz: string } }) {
  return <div className="lockbox" role="status"><Icon name="lock" size={22} /><div><b>{lock.en}</b><span className="uzt">{lock.uz}</span></div></div>;
}
