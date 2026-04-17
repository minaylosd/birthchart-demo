"use client";
import Link from "next/link";

interface LinkBtnProps {
  href: string;
  text: string;
  onClick?: () => void;
}

const LinkBtn = ({ href, text, onClick }: LinkBtnProps) => {
  return (
    <Link
      href={href}
      scroll={!onClick}
      onClick={onClick}
      className="text-2xl font-metana relative overflow-hidden">
      <p>{text} →</p>
    </Link>
  );
};

export default LinkBtn;
