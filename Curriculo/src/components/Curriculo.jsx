const nome = 'Jamal Junior';
const cidade = 'Bariri - SP';
const cargo = 'Cargo: Desenvolvedor Front-end'
const email = 'juniormedrado74@gmail.com'
const idade = 18

const skills = ['HTML', 'CSS', 'JavaScript', 'C#']

const idiomas = ['Português', 'Inglês basico']

const mentiras = [
    { name: 'Desenvolvedor Junior ', tech: ' Ceo 30 Praum' },
     { name: '8 anos de Trap br ', tech: ' Album Isso é Trap Mixtape' }
]

const Curriculo = () => {
    return (

        <div>
            <p><strong>Cargo:</strong> {cargo}</p>
            <p><strong>Cidade:</strong> {cidade}</p>
            <p><strong>Email:</strong> {email}</p>
            <p> Daqui a 5 anos você terá {idade + 5} anos </p>


            <h2>Habilidades</h2>
            <ul>
                {skills.map((skill) => (
                    <li key={skill}> {skill}</li>
                ))}
            </ul>
            <h2> Experiências</h2>

            <ul>
                {mentiras.map((mentira) => (
                    <li key={mentira.name}> {mentira.name} -
                         {mentira.tech} - {mentira.status}</li>
                ))}
            </ul>

 <h2> Linguas</h2>

            <ul>
                {idiomas.map((idioma) => (
                    <li key={idioma}> {idioma}</li>
                ))}
            </ul>


        </div>
    )
}

export default Curriculo
