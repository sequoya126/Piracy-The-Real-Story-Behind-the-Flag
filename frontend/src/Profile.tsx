import { forwardRef, useImperativeHandle, useRef } from 'react'
import Dialog, {
  dialogActionsStyle,
  dialogButtonStyle,
  type DialogHandle,
} from './Dialog'
import { useAccessibility } from './accessibility-essentials/AccessibilityProvider'

export type ProfileHandle = DialogHandle

const Profile = forwardRef<ProfileHandle>(function Profile(_, ref) {
  const { t } = useAccessibility()
  const dialogRef = useRef<DialogHandle>(null)

  useImperativeHandle(ref, () => ({
    open: () => dialogRef.current?.open(),
    close: () => dialogRef.current?.close(),
  }))

  return (
    <Dialog ref={dialogRef} labelledBy="profile-title">
      <h2 id="profile-title" style={{ marginTop: 0 }}>
        {t.profile}
      </h2>
      <p>{t.profilePlaceholder}</p>
      <div style={dialogActionsStyle}>
        <button type="button" style={dialogButtonStyle}>
          {t.features}
        </button>
        <button
          type="button"
          style={dialogButtonStyle}
          onClick={() => dialogRef.current?.close()}
        >
          {t.close}
        </button>
      </div>
    </Dialog>
  )
})

export default Profile
