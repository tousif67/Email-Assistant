
import { Container,Typography,Box,TextField, FormControl, InputLabel, Select, MenuItem, Button, CircularProgress, IconButton } from '@mui/material'
import './App.css'
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useState } from 'react'
import axios from 'axios';


function App() {
const[emailContent, setEmailContent] = useState('');  
const[tone, setTone] = useState('');  
const[loading, setLoading] = useState(false); 
const[generatedReply, setGeneratedReply] = useState(''); 
const [ copied, setCopied ] = useState(false);
const handleSubmit = async () =>{
  setLoading(true);
  try {
    const response = await axios.post("http://localhost:8080/api/email/generate", {
      emailContent,
      tone
    });
    setGeneratedReply(typeof response.data === 'string' ?
      response.data : JSON.stringify(response.data)
    );

  }catch(error) {

  } finally {
      setLoading(false);
  }

}

const handleCopy = async () => {
    if (generatedReply) {
      try {
        await navigator.clipboard.writeText(generatedReply);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      } catch (err) {
        setCopied(false);
      }
    }
  };

  return (
     <Container maxWidth="md" sx={{py:4}}>
      <Typography variant='h3' component="h1" sx={{mb:2}}>
        Email Reply Generator
      </Typography>
      
  <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
    <Box sx={{ flex: 1 }}>
      <TextField
        fullWidth
        multiline
        rows={6}
        variant='outlined'
        label="Original Email Content"
        value={emailContent || ''}
        onChange={(e) => setEmailContent(e.target.value)}
        sx={{mb:2}}
      />
    </Box>

    <FormControl sx={{ minWidth: 150 }} size="small">
      <InputLabel>Tone(Optional)</InputLabel>
      <Select
        value={tone}
        label="Tone"
        onChange={(e) => setTone(e.target.value)}
      >
        <MenuItem value="">
        </MenuItem>
        <MenuItem value="">None</MenuItem>
        <MenuItem value="Professional">Professional</MenuItem>
        <MenuItem value="Casual">Casual</MenuItem>
        <MenuItem value="Friendly">Friendly</MenuItem>
      </Select>
    </FormControl>
  </div>

      <Button variant="contained"
      onClick={handleSubmit}
       disabled = {!emailContent || loading}>
        {loading? <CircularProgress size={24}/> : "Generate Reply"}
      </Button>

     <div style={{ display: 'flex', marginTop: 16, gap: 16, alignItems: 'flex-start' }}>
        <Box sx={{ flex: 1, position: 'relative' }}>
          <TextField
            fullWidth
            multiline
            rows={6}
            variant='outlined'
            value={generatedReply || ''}
            inputProps={{ readOnly: true }}
            sx={{ mb: 2 }}
          />
          <IconButton
            size="small"
            onClick={handleCopy}
            sx={{
              position: 'absolute',
              top: 8,
              right: 40,
              zIndex: 1,
              background: 'white'
            }}
            disabled={!generatedReply}
            title={copied ? "Copied!" : "Copy"}
          >
            <ContentCopyIcon fontSize="small" color={copied ? "success" : "inherit"} />
          </IconButton>
        </Box>
      </div>


     </Container>
  )
}

export default App
