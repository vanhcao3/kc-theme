import { KcContext } from "keycloakify/login/KcContext";
import { I18n } from "./login/i18n";
import { TemplateProps } from "keycloakify/login/TemplateProps";

type CustomTemplateProps = Omit<TemplateProps<KcContext, I18n>, "doUseDefaultCss" | "headerNode">
type PageProps<T> = {
    kcContext: Extract<KcContext, { pageId: T }>,
    i18n: I18n,
    Template: (props: CustomTemplateProps) => JSX.Element
}

export type { CustomTemplateProps, PageProps }