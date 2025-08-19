import { Button, CardContent, Grid, TextField, Typography } from "@mui/material";
import { PageProps } from "../../type"

const Login = (props: PageProps<"login.ftl">) => {
    const { kcContext, i18n, Template } = props;
    const { realm, url, messagesPerField } = kcContext;
    const { msgStr } = i18n;
    const { loginWithEmailAllowed } = realm;

    return (
        <Template kcContext={kcContext} i18n={i18n}>
            <CardContent>
                <Typography textAlign="center" marginBottom="20px" variant="h4">{msgStr("doLogIn")}</Typography>
                <form action={url.loginAction} method="post">
                    <Grid container spacing={2}>
                        <Grid size={12}>
                            <TextField error={messagesPerField.existsError('username')} helperText={messagesPerField.getFirstError('username')} fullWidth name="username" label={loginWithEmailAllowed ? msgStr("usernameOrEmail") : msgStr("username")}></TextField>
                        </Grid>
                        <Grid size={12}>
                            <TextField error={messagesPerField.existsError('password')} helperText={messagesPerField.getFirstError('password')} fullWidth name="password" label={msgStr("password")} type="password"></TextField>
                        </Grid>
                        <Grid size={12}>
                            <Button fullWidth variant="contained" type="submit">{msgStr("doLogIn")}</Button>
                        </Grid>
                    </Grid>
                </form>
            </CardContent>
        </Template>
    )
}

export { Login }