import { ThemeToggle } from "./ThemeToggle";
import { TodayDate } from "./TodayDate";

export function UtilityBar() {
  return (
    <div className="utility">
      <div className="container utility__inner">
        <TodayDate />
        <ThemeToggle />
      </div>
    </div>
  );
}
