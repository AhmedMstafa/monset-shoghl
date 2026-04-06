import Image from 'next/image';

function Logo() {
  return (
    <div className="mb-2">
      <Image
        src="/images/main-logo.webp"
        alt="Shogol Logo"
        width={110}
        height={70}
        className="w-auto h-auto"
        priority
      />
    </div>
  );
}

export default function FormHeader() {
  return (
    <div className="grow flex justify-center items-center">
      <Logo />
    </div>
  );
}
