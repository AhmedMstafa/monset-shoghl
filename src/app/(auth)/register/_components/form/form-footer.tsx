export default function FormFooter({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grow flex items-center justify-around">{children}</div>
  );
}
