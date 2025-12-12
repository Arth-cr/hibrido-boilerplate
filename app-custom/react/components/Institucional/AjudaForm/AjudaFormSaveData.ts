export interface AjudaFormFields {
  nome: string
  email: string
  comentario: string
}
export class AjudaMasterDataService {
  private url = '/api/dataentities/AJ/documents'
  public postRequest(props: AjudaFormFields): Promise<Response> {
    const headers = {
      'Content-Type': 'application/json',
      Accept: 'application/vnd.vtex.ds.v10+json',
    }

    const config: RequestInit = {
      method: 'post',
      headers,
      body: JSON.stringify(props),
    }

    return fetch(this.url, config).then(response => {
      if (!response.ok) {
        throw new Error('Request failed')
      }
      return response
    })
  }
}
