// Shared by both languages. Filling these fields does not publish the policy.
const operatorName = null // [확정된 법적 사업자명]
const effectiveDate = null // [시행일] YYYY-MM-DD
const email = 'support@huggingbeetle.com'

export function privacyPage(t, title) {
  const operator = operatorName?.replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    ?? t('Pending business registration', '사업자등록 후 확정 예정')
  const date = effectiveDate ?? t('To be set at publication', '공개 시 확정 예정')

  return `<section class="inner policy">
    <span class="status">${t('Draft · Not in effect', '검토 중인 초안 · 시행 전')}</span>
    <h1>Haruvi Music<br>${title}</h1>
    <p>${t(
      'Haruvi Music is an Android diary app by Hugging Beetle. This draft explains what the app stores on your device and what happens if you email us.',
      'Haruvi Music은 Hugging Beetle이 개발하는 Android용 일기 앱입니다. 이 초안은 기기에 저장되는 정보와 이메일로 문의할 때 처리되는 정보를 구분해 설명합니다.'
    )}</p>
    <p><strong>${t('Operator', '운영 주체')}</strong> · ${operator}<br>
    <strong>${t('Effective date', '시행일')}</strong> · ${date}</p>

    <h2>${t('What your device stores', '기기에 저장하는 정보와 목적')}</h2>
    <p>${t(
      'You can use Haruvi Music without signing up. The app has no server accounts and does not automatically upload your diary to a developer server.',
      'Haruvi Music은 회원가입 없이 사용할 수 있습니다. 서버 계정 기능이 없으며 일기를 개발자 서버에 자동으로 업로드하지 않습니다.'
    )}</p>
    <p>${t(
      'The app stores titles, entries and drafts so you can write, edit and read your diary. It uses entry IDs, diary dates and creation and edit times to organize records and show them on the calendar.',
      '앱은 일기를 작성하고 수정하거나 다시 읽을 수 있도록 제목, 본문과 초안을 저장합니다. 기록을 구분하고 달력에 표시하기 위해 일기별 식별자, 일기 날짜, 작성 및 수정 시각을 사용합니다.'
    )}</p>

    <h2>${t('Encryption and your PIN', '암호화와 PIN')}</h2>
    <p>${t(
      'The app uses local storage in Android WebView. It derives a key from your PIN and encrypts your diary and drafts on your device using AES-256-GCM. The encrypted diary file does not contain your PIN in plain text. If you forget your PIN, you may lose access to your diary or backups.',
      '앱은 Android WebView의 로컬 저장소를 사용합니다. PIN으로 암호화 키를 생성하고 일기와 초안을 AES-256-GCM 방식으로 암호화해 기기 내부에 저장합니다. 암호화된 일기 저장본에는 PIN 원문이 포함되지 않습니다. PIN을 잊으면 일기나 백업을 열지 못할 수 있습니다.'
    )}</p>
    <p>${t(
      'The app uses your language, theme and auto-lock preferences to personalize the interface and control access. It stores some preferences separately on the device, along with failed PIN attempt counts and wait times used to limit repeated attempts.',
      '앱은 언어, 테마 및 자동 잠금 설정을 화면 표시와 접근 보호에 사용합니다. 일부 설정은 기기에 별도로 저장하며, 반복 입력을 제한하기 위해 PIN 입력 실패 횟수와 대기시간 등 보안 상태도 별도로 저장합니다.'
    )}</p>

    <h2>${t('Opening this policy', '개인정보처리방침 열람')}</h2>
    <p>${t(
      'When you open the policy from Settings, the app asks Android to open the page in an external browser. The link contains no diary text or PIN. The browser contacts the website, which may receive your IP address and browser information.',
      '설정에서 이 방침을 열면 앱은 Android에 외부 브라우저로 페이지를 열도록 요청합니다. 링크에는 일기 본문이나 PIN이 포함되지 않습니다. 브라우저가 웹사이트에 접속할 때 IP 주소와 브라우저 정보가 웹사이트에 전달될 수 있습니다.'
    )}</p>

    <h2>${t('Backups and recovery files', '백업과 복구 파일')}</h2>
    <p>${t(
      'You choose whether and where to save an encrypted backup. It may include entries, drafts and settings. If you choose a cloud provider such as Google Drive, the file may be transferred to that service and stored under its policies.',
      '이용자는 암호화된 백업을 만들지, 어디에 저장할지 직접 선택합니다. 백업에는 일기, 초안과 일부 설정이 포함될 수 있습니다. Google Drive 같은 클라우드 저장소를 선택하면 파일이 해당 서비스로 전송되어 그 서비스의 정책에 따라 저장될 수 있습니다.'
    )}</p>
    <p>${t(
      'Restoring a backup replaces your current entries, draft, theme and auto-lock preference with the saved values. Use the PIN you had when you made the backup, even if you have changed it since. Restoring keeps your current app PIN.',
      '백업을 복원하면 현재 일기와 초안, 테마와 자동 잠금 설정이 백업 내용으로 교체됩니다. PIN을 변경했더라도 기존 백업을 열려면 백업 당시의 PIN이 필요합니다. 복원 후 앱의 현재 PIN은 유지됩니다.'
    )}</p>
    <p>${t(
      'After a storage error, you may be able to export a recovery file containing damaged data. Keep backup and recovery files private and manage access to the locations where you save them.',
      '저장 오류가 발생하면 손상된 데이터가 포함된 복구 파일을 내보낼 수 있습니다. 백업과 복구 파일은 이용자가 안전하게 관리하고 저장 위치에 접근할 수 있는 사람을 제한해 주세요.'
    )}</p>

    <h2>${t('Keeping and deleting records', '기록 보관과 삭제')}</h2>
    <p>${t(
      'You can view, edit, delete and back up entries in the app. Deleting an entry removes it from your current diary. An encrypted previous copy kept for recovery may still contain it until a later successful save replaces that copy.',
      '앱에서 일기를 열람, 수정, 삭제하고 백업할 수 있습니다. 삭제한 일기는 현재 목록에서 사라집니다. 다만 오류 복구를 위해 보관한 암호화된 이전 저장본에는 이후 정상 저장으로 그 사본이 교체될 때까지 삭제 전 기록이 남을 수 있습니다.'
    )}</p>
    <p>${t(
      'Clearing app data in Android settings or uninstalling the app can remove local records. You may lose entries you have not backed up. Separately saved backups and recovery files may remain even after you uninstall the app. Delete them yourself from each storage location.',
      'Android 설정에서 앱 데이터를 삭제하거나 앱을 제거하면 기기 내부의 기록이 지워질 수 있습니다. 백업하지 않은 기록은 복구하지 못할 수 있습니다. 별도로 저장한 백업과 복구 파일은 앱 제거 후에도 남을 수 있으므로 각 저장 위치에서 직접 삭제해 주세요.'
    )}</p>

    <h2>${t('Support email and retention', '고객지원 이메일 처리와 보관기간')}</h2>
    <p>${t(
      'When you email us, ImprovMX forwards your message to Gmail. To deliver messages, resolve support issues and respond to privacy requests, we may process your email address, display name, subject, message, attachments and technical delivery information.',
      '보내신 문의 메일은 ImprovMX를 통해 Gmail로 전달됩니다. 이메일 전달, 고객지원 및 개인정보 관련 요청 처리를 위해 발신자 이메일 주소와 표시 이름, 제목, 문의 내용, 첨부파일 및 전달에 필요한 기술 정보를 처리할 수 있습니다.'
    )}</p>
    <p>${t(
      'We keep personal information from your inquiry for up to one year after we resolve it, then delete it. If the law requires us to retain specific information separately, we keep that information as required by law.',
      '문의에 포함된 개인정보는 문의 처리 완료 후 최대 1년간 보관한 뒤 삭제합니다. 법령에 따라 별도로 보존해야 하는 정보는 해당 법적 요건에 따라 보관하고 처리합니다.'
    )}</p>

    <h2>${t('Age and children’s privacy', '대상 연령과 아동 개인정보')}</h2>
    <p>${t(
      'The intended age groups and any additional safeguards for children are under review. The app does not ask for a date of birth when you create a local profile. Parents or guardians with privacy questions can contact us below.',
      '대상 연령과 아동을 위한 추가 보호 조치는 검토 중입니다. 기기에서 프로필을 만들 때 생년월일을 입력받지 않습니다. 보호자는 아래 연락처로 개인정보 관련 문의를 할 수 있습니다.'
    )}</p>

    <h2>${t('Your rights and how to contact us', '이용자 권리와 문의 방법')}</h2>
    <p>${t(
      'For support or to request access, correction, deletion or restriction of processing of personal information you provided by email, contact us below. We handle requests under applicable law. Please leave out your PIN, diary entries and backup files.',
      '고객지원이나 이메일로 제공한 개인정보의 열람, 정정, 삭제 또는 처리정지를 원하시면 아래 주소로 문의해 주세요. 관련 법령에 따라 요청을 처리합니다. PIN, 일기 원문과 백업 파일은 보내지 마세요.'
    )}</p>
    <a href="mailto:${email}"><u>${email}</u></a>

    <h2>${t('Changes to this policy', '개인정보처리방침 변경')}</h2>
    <p>${t(
      'If our practices or applicable laws change, we will post the revised policy and its effective date on huggingbeetle.com. We will give additional notice or seek consent when required by law.',
      '개인정보 처리 방식이나 관련 법령이 바뀌어 방침을 개정하면 huggingbeetle.com에 변경 내용과 시행일을 공지합니다. 법령에 따라 추가 안내나 동의가 필요한 경우 해당 절차를 진행합니다.'
    )}</p>
  </section>`
}
