import Image, { type ImageProps } from "next/image";

type SmartImageProps = Omit<ImageProps, "src" | "alt"> & {
  src: string;
  alt: string;
};

export function SmartImage({
  src,
  alt,
  width,
  height,
  fill,
  sizes,
  style,
  className,
  priority,
  loading,
  ...props
}: SmartImageProps) {
  const isLocal = src.startsWith("/");
  // Blog uploads use `/api/blog/media?p=...` — avoid next/image query-string restrictions.
  const usePlainImg = !isLocal || src.startsWith("/api/blog/media");

  if (usePlainImg) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={typeof width === "number" ? width : undefined}
        height={typeof height === "number" ? height : undefined}
        className={className}
        style={
          fill
            ? {
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                ...style,
              }
            : typeof width === "number" && typeof height === "number"
              ? style
              : {
                  width: "100%",
                  height: "auto",
                  ...style,
                }
        }
        loading={priority ? "eager" : loading === "eager" ? "eager" : "lazy"}
      />
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes ?? "100vw"}
        className={className}
        style={style}
        priority={priority}
        {...props}
      />
    );
  }

  const resolvedWidth = typeof width === "number" ? width : 1200;
  const resolvedHeight = typeof height === "number" ? height : 800;
  const hasExplicitSize = typeof width === "number" && typeof height === "number";

  return (
    <Image
      src={src}
      alt={alt}
      width={resolvedWidth}
      height={resolvedHeight}
      sizes={sizes ?? "(max-width: 900px) 100vw, 50vw"}
      className={className}
      style={
        hasExplicitSize
          ? style
          : {
              width: "100%",
              height: "auto",
              ...style,
            }
      }
      priority={priority}
      {...props}
    />
  );
}
