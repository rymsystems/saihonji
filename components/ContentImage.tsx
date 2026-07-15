import Image from "next/image";
import { imageSizes } from "@/lib/images";

type Props = {
  /** ファイル名（例: "montyu.png"）。/images/ 配下を参照する */
  name: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

// public/images の画像を実寸のアスペクト比で表示する共通コンポーネント。
// 表示サイズは className（既定で親幅いっぱい）で制御する。
export default function ContentImage({
  name,
  alt,
  className = "",
  sizes = "(min-width: 900px) 900px, 100vw",
  priority = false,
}: Props) {
  const dim = imageSizes[name];
  if (!dim) {
    throw new Error(`imageSizes に "${name}" の寸法がありません`);
  }
  return (
    <Image
      src={`/images/${name}`}
      alt={alt}
      width={dim.w}
      height={dim.h}
      sizes={sizes}
      priority={priority}
      className={`h-auto ${className}`}
    />
  );
}
