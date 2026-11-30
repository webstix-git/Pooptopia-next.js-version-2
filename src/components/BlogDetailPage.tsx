import { AdminBlogBarSlot } from "@/components/AdminBlogBarSlot";
import { EditableBlogDetail } from "@/components/EditableBlogDetail";
import { liveSlugForLocalHref } from "@/lib/blog-href";
import {
  applyDetailOverride,
  findExistingBlogPost,
  getBaseDescription,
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
  const post = findExistingBlogPost(postKey);
  const overrides = await readBlogOverrides();
  const override = overrides[postKey];
  const baseDescription = detailBaseDescription(props);

  const firstImage = props.blocks.find((block) => block.type === "image");
  const merged = applyDetailOverride(
    {
      title: props.title,
      description: baseDescription,
      date: props.date,
      dateLabel: props.dateLabel,
      blocks: props.blocks,
      image: firstImage && firstImage.type === "image" ? firstImage.src : post?.image,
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
