import { UserActionId } from '@/shared/ui/molecules/UserActionsList';

export interface ProfileFormData {
name: string;
email: string;
birthDate: Date | null;
gender: string;
city: string;
about: string;
}

export interface ProfileCardProps {
activeActionId?: UserActionId;
onActionSelect?: (id: UserActionId) => void;
formData: ProfileFormData;
onChange: (field: keyof ProfileFormData, value: unknown) => void;
onSave?: () => void;
avatarUrl?: string;
onAvatarChange?: (file: File) => void;
className?: string;
saveButtonDisabled?: boolean;
}
