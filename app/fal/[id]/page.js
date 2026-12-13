
export default async function FalPage ({ params}){
    const { id } = await params;

    return <div>{id}</div>
}