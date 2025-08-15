

type Props = {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
};

export default function Switch({ checked, onChange, label }: Props) {
  return (
    <label style={{display:"inline-flex",alignItems:"center",gap:8,cursor:"pointer"}}>
      <span
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{
          width: 44,
          height: 24,
          borderRadius: 999,
          background: checked ? "#2563eb" : "#d1d5db",
          position: "relative",
          transition: "all .2s",
        }}
      >
        <span
          style={{
            position: "absolute",
            top: 2,
            left: checked ? 22 : 2,
            width: 20,
            height: 20,
            borderRadius: "50%",
            background: "#fff",
            boxShadow: "0 1px 2px rgba(0,0,0,.2)",
            transition: "all .2s",
          }}
        />
      </span>
      {label && <span>{label}</span>}
    </label>
  );
}
