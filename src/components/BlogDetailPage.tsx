import { notFound } from "next/navigation";
import { AdminBlogBarSlot } from "@/components/AdminBlogBarSlot";
import { EditableBlogDetail } from "@/components/EditableBlogDetail";
import { liveSlugForLocalHref } from "@/lib/blog-href";
import {
  applyDetailOverride,
  findCustomBlogPost,
  findExistingBlogPost,
  getBaseDescription,
  isBlogPostRemoved,
  overrideKeyFromHref,
  readBlogOverrides,
} from "@/lib/blog-overrides";
import { liveBlogDescriptions } from "@/lib/live-blog-descriptions";
import type { ArticleBlock } from "@/lib/neosporin-article";

type BlogDetailPageProps = {
  title: string;
  currentHref: string;
  date: string;
  dateLabel: string;
  description: string;
  blocks: ArticleBlock[];
};

function detailBaseDescription({
  currentHref,
  description,
}: Pick<BlogDetailPageProps, "currentHref" | "description">) {
  const postKey = overrideKeyFromHref(currentHref);
  const post = findExistingBlogPost(postKey);
  const liveSlug = liveSlugForLocalHref(currentHref);
  return (
    description ||
    (post ? getBaseDescription(post) : "") ||
    liveBlogDescriptions[liveSlug] ||
    ""
  );
}

export async function BlogDetailPage(props: BlogDetailPageProps) {
  const postKey = overrideKeyFromHref(props.currentHref);
  if (await isBlogPostRemoved(postKey)) notFound();

  const post = findExistingBlogPost(postKey);
  const custom = await findCustomBlogPost(postKey);
  const overrides = await readBlogOverrides();
  const override = overrides[postKey] ?? (custom
    ? {
        title: custom.detail.title,
        description: custom.detail.description,
        date: custom.detail.date,
        dateLabel: custom.detail.dateLabel,
        image: custom.detail.image,
        caption: custom.detail.caption,
        content: custom.detail.content,
      }
    : undefined);
  const baseDescription = detailBaseDescription(props);

  const firstImage = props.blocks.find((block) => block.type === "image");
  const merged = applyDetailOverride(
    {
      title: props.title,
      description: baseDescription,
      date: props.date,
      dateLabel: props.dateLabel,
      blocks: props.blocks,
      image:
        firstImage && firstImage.type === "image"
          ? firstImage.src
          : custom?.post.image || post?.image,
    },
    override,
  );

  return (
    <>
      <AdminBlogBarSlot showPreview />
      <EditableBlogDetail
        postKey={postKey}
        isAdmin={false}
        detectAdmin
        title={merged.title}
        description={merged.description}
        date={merged.date}
        dateLabel={merged.dateLabel}
        image={merged.image}
        caption={merged.caption}
        contentText={merged.contentText}
        currentHref={props.currentHref}
        blocks={merged.blocks}
        hideAdminBar
      />
    </>
  );
}
