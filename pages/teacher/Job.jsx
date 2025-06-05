import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { useTeacherProfilesContext } from '../../contexts/teacher/TeacherProfiles';
import Button from '../../components/Button';
import ProfessionalProfile from './EditProfessionalProfile';
import { GET } from '../../utils/request';
import { useEffect, useState } from 'react';
import JobCard from '../../components/teacher/JobCard';
import toastMessage from '../../utils/toast';
import CircularLoading from '../../components/CircularLoading';

export default function Job() {
  const [value, setValue] = useState('1')
  const [jobs, setJobs] = useState(null)
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  
    useEffect(() => {
      GET({ url: "/job/list" })
        .then((response) => {
          if (response.status == "success") {
            setJobs(() => response.jobs);
          } else if (response.error) {
            toastMessage("error", response.error);
          }
        })
        .catch((error) => {
          toastMessage("error", error);
        });
    }, []);
  
  return (
    <Box sx={{ width: '100%',}}>
      <TabContext value={value}> 
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <TabList onChange={handleChange} variant='fullWidth' aria-label="Jobs Label">
            <Tab st className='capitalize' label="Market" value="1" />
            <Tab label="My Jobs" value="2" />
            <Tab label="Profile" value="3" />
          </TabList>
        </Box>
        <TabPanel value="1" style={{padding:0}}>
          {
            jobs != null ?
            jobs.map((job)=>(
              <JobCard  job={job} key={job.id} />
            ))
            :
            <CircularLoading />
          }
        </TabPanel>
        <TabPanel value="2">My Jobs</TabPanel>
        <TabPanel value="3">
           <ProfessionalProfile />
        </TabPanel>
      </TabContext>
    </Box>
  );
}
