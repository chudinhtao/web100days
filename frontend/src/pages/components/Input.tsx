type Props = {
  type?: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function Input({
  type = "text",
  placeholder,
  value,
  onChange,
}: Props) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="
        w-full rounded-xl border border-gray-300 px-4 py-3
        focus:outline-none focus:border-[#166534]
        focus:ring-2 focus:ring-[#166534]/30
        transition
      "
    />
  );
}
