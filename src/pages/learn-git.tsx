import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { Grid, Stack } from '@mui/material';
import StagingTable from '../components/StagingTable';

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

function TabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`vertical-tabpanel-${index}`}
            aria-labelledby={`vertical-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box sx={{ p: 3 }}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    );
}

function a11yProps(index: number) {
    return {
        id: `vertical-tab-${index}`,
        'aria-controls': `vertical-tabpanel-${index}`,
    };
}

export default function VerticalTabs() {
    const [value, setValue] = React.useState(0);

    //@ts-ignore
    const handleChange = (newValue: string) => {
        setValue(newValue as any);
    };

    return (
        <Box
            sx={{ flexGrow: 1, bgcolor: 'background.paper', display: 'flex', height: 500 }}
        >
            <Tabs
                orientation="vertical"
                variant="scrollable"
                value={value}
                // @ts-ignore
                onChange={handleChange}
                aria-label="Vertical tabs example"
                sx={{ borderRight: 1, borderColor: 'divider' }}
            >
                <Tab label="Introduction" {...a11yProps(0)} />
                <Tab label="Install" {...a11yProps(1)} />
                <Tab label="Commit" {...a11yProps(2)} />
                <Tab label="Git Clone" {...a11yProps(3)} />
                <Tab label="Staging" {...a11yProps(4)} />
                <Tab label="Commit History" {...a11yProps(5)} />
                <Tab label="Branching" {...a11yProps(6)} />
                <Tab label="Remote" {...a11yProps(7)} />
            </Tabs>
            <TabPanel value={value} index={0}>
                Git -- what changed , when changed , who changed , where changed
                <Grid container spacing={2} sx={{ marginTop: "10px" }}>
                    <Grid size={8}>
                        Git Locally
                    </Grid>
                    <Grid size={4}>
                        Git Remotely
                    </Grid>
                </Grid>
            </TabPanel>
            <TabPanel value={value} index={1}>
                Install Git from Official Website
                <br />
                <code>git --version</code>
                <br />
                <code>git init</code>
                <br />
                For List All the Folder and Files
                <br />
                <code>ls</code>
                <br />
                To see hidden files
                <br />
                <code>ls -force</code>
                <br />
                Global Name Change code
                <br />
                <code>
                    git  config --global user.name ''
                </code>
                <br />
                Global Email Change code
                <br />
                <code>
                    git  config --global user.email ''
                </code>
            </TabPanel>
            <TabPanel value={value} index={2}>
                Commit Means Just to Save Your file in the Git
                <br />
                <code>
                    git commit -m ""
                </code>
            </TabPanel>
            <TabPanel value={value} index={3}>
                <code>
                    git clone url .
                </code>
            </TabPanel>
            <TabPanel value={value} index={4}>
                <StagingTable />
                <Stack direction="row" spacing={2} sx={{ marginTop: "20px" }}>
                    <Box>
                        <img src={"/public/staging_1.png"} alt="Logo" width={300} />
                    </Box>
                    <Box>
                        <img src={"/public/staging_2.png"} alt="Logo" width={300} />
                    </Box>
                    <Box>
                        Remove from staging
                        <br />
                        <code>
                            git reset
                        </code>
                        <br />
                        I Need the File Both Stage & Locally Means
                        <br />
                        <code>
                            git reset --hard
                        </code>
                        <br />
                        Deletes from computer
                        <br />
                        <code>
                            rm hello.txt
                        </code>
                        <br />
                        Both Stages deletion & Deletes from computer
                        <br />
                        <code>
                            git rm hello.txt
                        </code>
                        <br />
                        only Stages deletion
                        <br />
                        <code>
                            git rm --cached hello.txt
                        </code>
                    </Box>
                </Stack>
            </TabPanel>
            <TabPanel value={value} index={5}>
                All Commit Logs
                <br />
                <code>
                    git log
                </code>
                <br />
                One Line Commit Log
                <br />
                <code>
                    git log --oneline
                </code>
            </TabPanel>
            <TabPanel value={value} index={6}>
                Check Weather any branch is available in this project
                <br />
                <code>
                    git branch
                </code>
                <br />
                Create an New Branching
                <br />
                <code>
                    git branch development
                </code>
                <br />
                Change Main to Development
                <br />
                <code>
                    git checkout development
                </code>
                <br />
                <Box sx={{ display: 'flex' }}>
                    <h6>SHORT CUT</h6> Create branch and Switch to the Branch
                </Box>
                <code>
                    git checkout -b feature-branch
                </code>

                <br />
                Force to Change main branch
                <br />
                <code>
                    git checkout -f main
                </code>
                <br />
                merge with main branch
                <br />
                <code>
                    git merge main -m "Merge main into feature"
                </code>
                <br />
                <code>
                    git merge branch-name -m "message"
                </code>
                <br />
                <code>
                    git switch -
                </code>
            </TabPanel>
            <TabPanel value={value} index={7}>
                create an new Repository in github
                check the remote
                <br />
                <code>
                    git remote -v
                </code>
                <br />
                <code>
                    git remote add orgiin url
                </code>
                <br />
                <code>
                    git push -u origin main
                </code>
                <br />
                1. Change the URL (Already existing remote change url)
                <br />
                <code>
                    git remove set-url origin url
                </code>
                <br />
                2. Remove a Remote Complete
                <code>
                    git remote remove origin
                </code>
            </TabPanel>
        </Box>
    );
}
