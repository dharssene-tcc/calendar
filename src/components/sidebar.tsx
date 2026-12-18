import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

const unitOptions = [
  { value: "1", label: "Option 1" },
  { value: "2", label: "Option 2" },
];

const Sidebar = () => {
  return (
    <div className="grid gap-5 p-5">
      <section>
        <p className="text-sm text-muted-foreground">Country: India</p>
        <h2 className="mt-1 text-base font-bold">
          <span>👋</span> Welcome
        </h2>
        <p className="mt-2 text-sm leading-relaxed">
          Welcome to the Trading Days Calendar App. Here you can enter and edit
          your trading days. You can edit up to PY-1 and you will be able to
          update next year as of December CY. Click the CY (i) icon in the top
          right for instructions on how to update.
        </p>
      </section>

      <section className="grid gap-2">
        <label htmlFor="business-unit" className="text-sm font-semibold">
          Business Unit
        </label>
        <Select items={unitOptions}>
          <SelectTrigger
            id="business-unit"
            className="w-full bg-muted data-[size=default]:h-10"
          >
            <SelectValue placeholder="Select a business unit" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Business Units</SelectLabel>
              {unitOptions.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </section>

      <section className="grid gap-2">
        <label htmlFor="management-unit" className="text-sm font-semibold">
          <span aria-hidden="true">🏬</span> Management Unit
        </label>
        <Select items={unitOptions}>
          <SelectTrigger
            id="management-unit"
            className="w-full bg-muted data-[size=default]:h-10"
          >
            <SelectValue placeholder="Select a management unit" />
          </SelectTrigger>

          <SelectContent>
            <SelectGroup>
              <SelectLabel>Management</SelectLabel>
              {unitOptions.map(({ value, label }) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </section>
    </div>
  );
};

export default Sidebar;
