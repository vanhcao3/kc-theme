import { Box, Card, Typography } from "@mui/material"
import { CustomTemplateProps } from "../type"

const Template = (props: CustomTemplateProps) => {
    const { children, kcContext } = props
    const { realm } = kcContext
    return (
        <Box display="flex" alignItems="center" justifyContent="center" height="100vh">
            <Box width="400px">
                <Card>{children}</Card>
                <Box display="flex">
                    <Typography>
                        {realm.displayName}
                    </Typography>
                </Box>
            </Box>
        </Box>
    )
}

export { Template }