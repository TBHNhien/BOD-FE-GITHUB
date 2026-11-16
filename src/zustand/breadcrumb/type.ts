interface CrumbItem {
  name: string
  pathname: string
  subName?: string
  subPathName?: string
  childName?: string
}

type BreadcrumbState = {
  crumb: CrumbItem
}

type BreadcrumbActions = {
  setCrumb: (crumb: CrumbItem) => void
}
