
import { computed, unref } from "vue";
import { useHead, useSeoMeta } from "@unhead/vue";
import {
    useSchemaOrg,
    definePerson,
    defineWebPage,
    defineWebSite,
} from "@unhead/schema-org/vue";
import { useI18n } from "vue-i18n";

interface SiteHeadOptions {
    canonicalPath?: string;
    noIndex?: boolean;
}

export function useSiteHead(
    titleKey: string,
    descriptionKey: string,
    options: SiteHeadOptions = {},
) {
    const { t, locale } = useI18n();

    const SITE_URL = "https://trab-ml.github.io/portfolio/";
    const SITE_NAME = "Bernard T. - Portfolio";

    const title = computed(() => t(titleKey));
    const description = computed(() => t(descriptionKey));

    const authorName = computed(() =>
        t("footer.contact.author"),
    );

    const linkedinUrl = computed(() =>
        t("footer.contact.linkedin"),
    );

    const currentLocale = computed(() => locale.value);
    const language = computed(() =>
        currentLocale.value.split("-")[0],
    );

    const ogLocale = computed(() =>
        currentLocale.value.replace("-", "_"),
    );

    const canonicalUrl = computed(() => {
        const path = options.canonicalPath ?? "";

        return new URL(
            path.replace(/^\/+/, ""),
            SITE_URL,
        ).toString();
    });

    const ogImage = computed(
        () => new URL("portfolio-homepage.png", SITE_URL).toString(),
    );

    const robots = computed(() =>
        options.noIndex
            ? "noindex,nofollow"
            : "index,follow",
    );

    useHead({
        htmlAttrs: {
            lang: language,
            "data-theme": "light",
        },

        link: [
            {
                rel: "canonical",
                href: canonicalUrl,
            },
        ],

        meta: [
            {
                name: "google-site-verification",
                content:
                    "5hKM7mYyRjYLtipo8mCPd_1Y9ybCIBMir08xHnlD7QY",
            },
            {
                name: "robots",
                content: robots,
            },
            {
                name: "referrer",
                content: "strict-origin-when-cross-origin",
            },
        ],
    });

    useSeoMeta({
        title,
        description,

        ogType: "website",
        ogLocale,
        ogUrl: canonicalUrl,
        ogSiteName: SITE_NAME,
        ogTitle: title,
        ogDescription: description,
        ogImage,
        ogImageWidth: 1200,
        ogImageHeight: 630,
        ogImageType: "image/png",
        ogImageAlt: title,

        twitterCard: "summary_large_image",
        twitterTitle: title,
        twitterDescription: description,
        twitterImage: ogImage,
        twitterImageAlt: title,
    });

    useSchemaOrg([
        defineWebSite({
            "@id": `${SITE_URL}#website`,
            url: SITE_URL,
            name: SITE_NAME,
            inLanguage: currentLocale,
            publisher: {
                "@id": `${SITE_URL}#person`,
            },
        }),

        defineWebPage({
            "@id": computed(() => `${canonicalUrl.value}#webpage`),
            url: canonicalUrl,
            name: title,
            description,
            inLanguage: currentLocale,
            isPartOf: {
                "@id": `${SITE_URL}#website`,
            },
            about: {
                "@id": `${SITE_URL}#person`,
            },
        }),

        definePerson({
            "@id": `${SITE_URL}#person`,
            name: authorName,
            url: SITE_URL,
            image: ogImage,
            jobTitle: "Ingénieur Logiciel",
            sameAs: [linkedinUrl],
        }),
    ]);
}
