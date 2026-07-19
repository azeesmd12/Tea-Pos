import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { Check, CircleHelp, CreditCard, DatabaseBackup, Eye, EyeOff, FileDown, FileUp, Palette, Settings2, ShieldCheck, Store } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { useAppDispatch, useAppSelector } from '../../../app/hooks'
import { QrImageUpload } from '../../../components/payment'
import { selectBills } from '../../bills/billsSlice'
import { selectProducts } from '../../products/productsSlice'
import { saveSettings, selectSettings, selectSettingsSaving, uploadQrImage } from '../settingsSlice'
import type { AppSettings, SettingsDraft } from '../../../types'
import { createBackup, parseBackup } from '../../../utils/backup'
import { getErrorMessage } from '../../../utils/error'

type SettingsSection = 'general' | 'security' | 'payment' | 'appearance' | 'backup' | 'about'
type SettingsFormValues = SettingsDraft & { passwordLoginEnabled: boolean; adminPassword: string; confirmPassword: string }

const sections: { id: SettingsSection; label: string; icon: typeof Store }[] = [
  { id: 'general', label: 'General', icon: Store }, { id: 'security', label: 'Security', icon: ShieldCheck },
  { id: 'payment', label: 'Payment', icon: CreditCard }, { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'backup', label: 'Backup', icon: DatabaseBackup }, { id: 'about', label: 'About', icon: CircleHelp },
]

const toFormValues = (settings: AppSettings): SettingsFormValues => ({ ...settings, passwordLoginEnabled: false, adminPassword: '', confirmPassword: '' })

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block text-sm font-semibold text-slate-800"><span>{label}</span><span className="mt-2 block">{children}</span></label>
}

const inputClass = 'h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm font-normal text-slate-800 outline-none transition focus:border-brand-600 focus:ring-4 focus:ring-brand-100'

export function SettingsWorkspace() {
  const dispatch = useAppDispatch()
  const settings = useAppSelector(selectSettings)
  const products = useAppSelector(selectProducts)
  const bills = useAppSelector(selectBills)
  const isSaving = useAppSelector(selectSettingsSaving)
  const [activeSection, setActiveSection] = useState<SettingsSection>('general')
  const [showPassword, setShowPassword] = useState(false)
  const { control, formState: { errors }, handleSubmit, register, reset, setValue, watch } = useForm<SettingsFormValues>({ defaultValues: toFormValues(settings) })
  const passwordLoginEnabled = watch('passwordLoginEnabled')
  const qrImageUrl = watch('qrImageUrl')

  useEffect(() => { reset(toFormValues(settings), { keepDirtyValues: true }) }, [reset, settings])

  const persistSettings = async (values: SettingsFormValues) => {
    const draft: SettingsDraft = {
      shopName: values.shopName, shopAddress: values.shopAddress, phone: values.phone, currency: values.currency,
      currencySymbol: values.currencySymbol, timezone: values.timezone, theme: values.theme, language: values.language,
      paymentMethods: values.paymentMethods, qrImageUrl: values.qrImageUrl,
    }
    try {
      await dispatch(saveSettings(draft)).unwrap()
      toast.success('Settings Saved')
    } catch (error) { toast.error(getErrorMessage(error, 'Unable to save settings.')) }
  }

  const uploadQr = async (file: File) => {
    try {
      const imageUrl = await dispatch(uploadQrImage(file)).unwrap()
      setValue('qrImageUrl', imageUrl, { shouldDirty: true })
      toast.success('QR Uploaded')
    } catch (error) { toast.error(getErrorMessage(error, 'Unable to upload QR image.')) }
  }

  const exportData = () => {
    const file = new Blob([JSON.stringify(createBackup(products, bills, settings), null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(file)
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `teapos-backup-${new Date().toISOString().slice(0, 10)}.json`
    anchor.click()
    URL.revokeObjectURL(url)
    toast.success('Backup Exported')
  }

  const importData = async (file: File) => {
    try {
      const backup = parseBackup(await file.text())
      reset(toFormValues(backup.settings))
      toast.success('Backup Imported')
    } catch (error) { toast.error(getErrorMessage(error, 'Backup validation failed.')) }
  }

  const content = {
    general: <div className="grid gap-5 sm:grid-cols-2"><Field label="Shop Name"><input className={inputClass} {...register('shopName', { required: 'Shop name is required' })} /></Field><Field label="Phone Number"><input className={inputClass} inputMode="tel" {...register('phone', { required: 'Phone number is required', pattern: { value: /^[0-9+()\-\s]{7,20}$/, message: 'Enter a valid phone number' } })} /></Field><Field label="Shop Address"><textarea className="min-h-24 w-full rounded-xl border border-slate-200 p-3 font-normal outline-none focus:border-brand-600 focus:ring-4 focus:ring-brand-100 sm:col-span-2" {...register('shopAddress', { required: 'Shop address is required' })} /></Field><Field label="Currency"><select className={inputClass} {...register('currency')}><option value="INR">Indian Rupee (INR)</option><option value="USD">US Dollar (USD)</option></select></Field><Field label="Currency Symbol"><input className={inputClass} {...register('currencySymbol', { required: 'Currency symbol is required' })} /></Field><Field label="Timezone"><select className={inputClass} {...register('timezone')}><option value="Asia/Kolkata">Asia/Kolkata</option><option value="UTC">UTC</option></select></Field></div>,
    security: <div className="space-y-5"><label className="flex items-center justify-between rounded-xl border border-slate-200 p-4"><span><span className="block font-semibold text-slate-800">Password Login Enabled</span><span className="mt-1 block text-sm text-slate-500">Require an admin password before sensitive actions.</span></span><input type="checkbox" className="size-5 accent-brand-600" {...register('passwordLoginEnabled')} /></label>{passwordLoginEnabled && <div className="grid gap-5 sm:grid-cols-2"><Field label="Admin Password"><span className="relative block"><input className={`${inputClass} pr-11`} type={showPassword ? 'text' : 'password'} {...register('adminPassword', { validate: (value) => !passwordLoginEnabled || value.length >= 4 || 'Use at least 4 characters' })} /><button type="button" className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-slate-400" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></span></Field><Field label="Confirm Password"><input className={inputClass} type={showPassword ? 'text' : 'password'} {...register('confirmPassword', { validate: (value) => !passwordLoginEnabled || value === watch('adminPassword') || 'Passwords do not match' })} /></Field></div>}<p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">Password storage is intentionally a secure-storage placeholder. No plaintext password is saved by this settings form.</p></div>,
    payment: <div className="space-y-6"><div className="grid gap-3 sm:grid-cols-2">{(['cash', 'upi', 'card', 'wallet'] as const).map((method) => <label key={method} className="flex items-center justify-between rounded-xl border border-slate-200 p-4"><span className="font-semibold capitalize text-slate-800">{method}</span><input type="checkbox" className="size-5 accent-brand-600" {...register(`paymentMethods.${method}`)} /></label>)}</div><Field label="UPI ID"><input className={inputClass} placeholder="teapos@upi" {...register('paymentMethods.upiId')} /></Field><Controller control={control} name="qrImageUrl" render={() => <QrImageUpload value={qrImageUrl} isUploading={isSaving} onUpload={uploadQr} />} /></div>,
    appearance: <div className="grid gap-5 sm:grid-cols-2"><Field label="Theme"><select className={inputClass} {...register('theme')}><option value="light">Light</option><option value="dark">Dark</option><option value="system">System</option></select></Field><Field label="Language"><select className={inputClass} {...register('language')}><option value="en">English</option><option value="ta">Tamil</option></select></Field><div className="sm:col-span-2"><Field label="Primary Color"><div className="flex h-11 items-center gap-3 rounded-xl border border-slate-200 px-3"><span className="size-6 rounded-lg bg-brand-600" /><span className="text-sm text-slate-600">#2563EB</span></div></Field></div></div>,
    backup: <div className="space-y-5"><div className="rounded-xl border border-slate-200 p-5"><div className="flex items-start gap-3"><FileDown className="text-brand-600" size={22} /><div><h3 className="font-semibold text-slate-800">Export Data</h3><p className="mt-1 text-sm text-slate-500">Export products, bills, and settings in one validated JSON backup.</p><button type="button" className="mt-4 rounded-xl bg-brand-600 px-4 py-2 text-sm font-semibold text-white" onClick={exportData}>Export Backup</button></div></div></div><div className="rounded-xl border border-slate-200 p-5"><div className="flex items-start gap-3"><FileUp className="text-brand-600" size={22} /><div><h3 className="font-semibold text-slate-800">Import Data</h3><p className="mt-1 text-sm text-slate-500">A TeaPOS backup is validated before its settings are loaded for review and saving.</p><label className="mt-4 inline-flex cursor-pointer rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"><input className="sr-only" type="file" accept="application/json" onChange={(event) => { const file = event.target.files?.[0]; if (file) void importData(file) }} />Select Backup File</label></div></div></div></div>,
    about: <div className="divide-y divide-slate-100 rounded-xl border border-slate-200"><div className="flex justify-between p-4"><span className="text-slate-500">Application Name</span><span className="font-semibold">TeaPOS</span></div><div className="flex justify-between p-4"><span className="text-slate-500">Version</span><span className="font-semibold">0.1.0</span></div><div className="flex justify-between p-4"><span className="text-slate-500">Developer</span><span className="font-semibold">TeaPOS Team</span></div><div className="flex justify-between p-4"><span className="text-slate-500">License</span><span className="font-semibold">Proprietary</span></div></div>,
  } satisfies Record<SettingsSection, ReactNode>

  return <form className="mx-auto max-w-6xl" onSubmit={handleSubmit(persistSettings)}><div className="mb-7"><p className="text-sm font-medium text-brand-600">Administration</p><h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Settings</h1></div><div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]"><nav className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm lg:flex-col lg:self-start" aria-label="Settings categories">{sections.map(({ id, label, icon: Icon }) => <button key={id} type="button" className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${activeSection === id ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50'}`} onClick={() => setActiveSection(id)}><Icon size={18} aria-hidden="true" />{label}</button>)}</nav><section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"><div className="mb-6 flex items-center gap-3"><Settings2 className="text-brand-600" size={22} /><h2 className="text-xl font-bold capitalize text-slate-900">{activeSection}</h2></div>{content[activeSection]}{activeSection !== 'backup' && activeSection !== 'about' && <div className="mt-7 flex items-center justify-between border-t border-slate-100 pt-5"><p className="text-sm text-rose-600">{errors.shopName?.message ?? errors.phone?.message ?? errors.shopAddress?.message ?? errors.adminPassword?.message ?? errors.confirmPassword?.message}</p><button className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-300" disabled={isSaving}><Check size={17} aria-hidden="true" />{isSaving ? 'Saving...' : 'Save Settings'}</button></div>}</section></div></form>
}
