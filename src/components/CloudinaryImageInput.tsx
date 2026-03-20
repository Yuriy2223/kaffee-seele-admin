import { useState } from 'react';
import { useInput, Labeled, Validator } from 'react-admin';
import { Button, CircularProgress, Box } from '@mui/material';

const CloudinaryImageInput = ({ source, label, validate }: { source: string; label?: string; validate?: Validator | Validator[] }) => {
    const { field, fieldState } = useInput({ source, validate });
    const [uploading, setUploading] = useState(false);

    const handleUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            });
            const data = await response.json();
            if (data.url) {
                field.onChange(data.url);
            }
        } catch (error) {
            console.error('Upload failed', error);
        } finally {
            setUploading(false);
        }
    };

    return (
        <Labeled label={label || source}>
            <Box sx={{ mt: 1, mb: 1 }}>
                {field.value && (
                    <Box sx={{ mb: 1 }}>
                        <img src={field.value} alt="Preview" style={{ maxWidth: '200px', borderRadius: '4px' }} />
                    </Box>
                )}
                <Button variant="contained" component="label" disabled={uploading}>
                    {uploading ? <CircularProgress size={24} /> : 'Upload Image'}
                    <input type="file" hidden accept="image/*" onChange={handleUpload} />
                </Button>
                {fieldState.error && <span style={{ color: 'red' }}>{fieldState.error.message}</span>}
            </Box>
        </Labeled>
    );
};

export default CloudinaryImageInput;
